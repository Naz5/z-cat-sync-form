const express = require('express');
const cors = require('cors');
const multer = require('multer');
const axios = require('axios');
const catalyst = require('zcatalyst-sdk-node');

const app = express();
app.use(cors());
app.use(express.json());

// Set up memory storage for file uploads
const upload = multer({ storage: multer.memoryStorage() });

app.post('/zoho-integration', upload.single('file'), async (req, res) => {
    // Initialize Catalyst SDK
    const catalystApp = catalyst.initialize(req);
    const db = catalystApp.datastore();
    const filestore = catalystApp.filestore();

    try {
        const { account_name, website, phone, deal_name, deal_stage } = req.body;
        const file = req.file;

        // --- STAGE 1: Save in Catalyst DB & File Store ---
        let fileStoreId = null;

        if (file) {
            // Dynamically find or list folders in File Store to pick the first folder automatically
            const foldersResult = await filestore.getAllFolders();
            console.log("DEBUG - foldersResult: ", JSON.stringify(foldersResult, null, 2));
            const folders = Array.isArray(foldersResult) ? foldersResult : (foldersResult.content || []);
            
            let targetFolder;
            if (folders && folders.length > 0) {
                console.log("DEBUG - first folder object: ", JSON.stringify(folders[0], null, 2));
                const folderIdStr = folders[0].folder_id || folders[0].id;
                
                const folderId = folderIdStr || "13532000000014801";
                targetFolder = filestore.folder(folderId);
            } else {
                throw new Error("No folders found in Catalyst File Store. Please create at least one folder in the Zoho Catalyst Console first.");
            }

            file.buffer.name = file.originalname;
            const uploadResult = await targetFolder.uploadFile({
                code: file.buffer,
                name: file.originalname
            });
            fileStoreId = uploadResult.id;
        }

        // Insert Account row into Catalyst Data Store
        const accountTable = db.table('Accounts');
        const insertedAccount = await accountTable.insertRow({
            Account_Name: account_name,
            Website: website,
            Phone: phone,
            File_Store_ID: fileStoreId ? String(fileStoreId) : null,
            CRM_Account_ID: null
        });

        // Insert Deal row into Catalyst Data Store (referencing insertedAccount.ROWID)
        const dealTable = db.table('Deals');
        const insertedDeal = await dealTable.insertRow({
            Account_ID: String(insertedAccount.ROWID),
            Deal_Name: deal_name,
            Deal_Stage: deal_stage,
            CRM_Deal_ID: null
        });

        // --- STAGE 2: Create in Zoho CRM + Attachment ---
        // Retrieve Zoho CRM Access Token securely via Catalyst Connection named 'zoho_crm'
        const connectionDetails = await catalystApp.connections().getConnectionCredentials('zoho_crm');
        const authHeader = connectionDetails.headers.Authorization || '';
        const accessToken = authHeader.replace('Zoho-oauthtoken ', '');
        const dataCenter = 'eu'; // eu DC matches the local config

        // 1. Ensure/Create Account in Zoho CRM
        const crmAccountId = await ensureCrmAccount(accessToken, dataCenter, account_name, website, phone);

        // 2. Create Deal in Zoho CRM linked to Account
        const crmDealId = await createCrmDeal(accessToken, dataCenter, crmAccountId, deal_name, deal_stage);

        // 3. If file exists, attach it to the Account in Zoho CRM
        if (file) {
            await uploadAttachmentToCrm(accessToken, dataCenter, crmAccountId, file.buffer, file.originalname);
        }

        // --- STAGE 3: Update crm_id values in Catalyst Data Store ---
        await accountTable.updateRow({
            ROWID: insertedAccount.ROWID,
            CRM_Account_ID: crmAccountId
        });

        await dealTable.updateRow({
            ROWID: insertedDeal.ROWID,
            CRM_Deal_ID: crmDealId
        });

        res.json({
            success: true,
            data: {
                account_id: crmAccountId,
                deal_id: crmDealId,
                account_url: `https://crm.zoho.${dataCenter}/crm/tab/Accounts/${crmAccountId}`,
                deal_url: `https://crm.zoho.${dataCenter}/crm/tab/Deals/${crmDealId}`
            }
        });

    } catch (error) {
        console.error("Integration Error: ", error);
        res.status(500).json({
            success: false,
            message: error.message || "An unexpected error occurred during integration"
        });
    }
});

// Helper: Ensure CRM Account
async function ensureCrmAccount(token, dc, name, website, phone) {
    const searchUrl = `https://www.zohoapis.${dc}/crm/v2/Accounts/search`;
    const searchRes = await axios.get(searchUrl, {
        headers: { Authorization: `Zoho-oauthtoken ${token}` },
        params: { criteria: `((Account_Name:equals:${name})and(Website:equals:${website}))` }
    });

    if (searchRes.data && searchRes.data.data && searchRes.data.data[0]) {
        return searchRes.data.data[0].id;
    }

    const createUrl = `https://www.zohoapis.${dc}/crm/v2/Accounts`;
    const createRes = await axios.post(createUrl, {
        data: [{ Account_Name: name, Website: website, Phone: phone }]
    }, {
        headers: { Authorization: `Zoho-oauthtoken ${token}` }
    });

    if (!createRes.data || !createRes.data.data || !createRes.data.data[0]) {
        throw new Error("Failed to create Account in Zoho CRM: " + JSON.stringify(createRes.data));
    }

    return createRes.data.data[0].details.id;
}

// Helper: Create CRM Deal
async function createCrmDeal(token, dc, accountId, name, stage) {
    const url = `https://www.zohoapis.${dc}/crm/v2/Deals`;
    const res = await axios.post(url, {
        data: [{
            Deal_Name: name,
            Stage: stage,
            Account_Name: { id: accountId }
        }]
    }, {
        headers: { Authorization: `Zoho-oauthtoken ${token}` }
    });

    if (!res.data || !res.data.data || !res.data.data[0]) {
        throw new Error("Failed to create Deal in Zoho CRM: " + JSON.stringify(res.data));
    }

    return res.data.data[0].details.id;
}

// Helper: Upload Attachment to CRM Account
async function uploadAttachmentToCrm(token, dc, accountId, fileBuffer, fileName) {
    const url = `https://www.zohoapis.${dc}/crm/v2/Accounts/${accountId}/Attachments`;
    const FormData = require('form-data');
    const form = new FormData();
    form.append('file', fileBuffer, { filename: fileName });

    await axios.post(url, form, {
        headers: {
            ...form.getHeaders(),
            Authorization: `Zoho-oauthtoken ${token}`
        }
    });
}

module.exports = app;
