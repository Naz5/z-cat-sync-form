<?php

namespace App\Services;

use App\DTOs\ZohoData;
use Illuminate\Support\Facades\Http;

class ZohoCrmService
{
    private ZohoTokenManager $tokenManager;
    private string $dataCenter;

    public function __construct(ZohoTokenManager $tokenManager)
    {
        $this->tokenManager = $tokenManager;
        $this->dataCenter = config('services.zoho.data_center', 'com');
    }

    public function processIntegration(ZohoData $data): array
    {
        $accountId = $this->ensureAccountExists($data->accountName, $data->website, $data->phone);
        
        $dealId = $this->createDeal($accountId, $data->dealName, $data->dealStage);

        return [
            'account_id' => $accountId,
            'deal_id' => $dealId,
            'account_url' => "https://crm.zoho.{$this->dataCenter}/crm/tab/Accounts/{$accountId}",
            'deal_url' => "https://crm.zoho.{$this->dataCenter}/crm/tab/Deals/{$dealId}",
        ];
    }

    private function ensureAccountExists(string $name, string $website, string $phone): string
    {
        // Search for existing account
        $response = Http::withToken($this->tokenManager->getAccessToken())
            ->get("https://www.zohoapis.{$this->dataCenter}/crm/v2/Accounts/search", [
                'criteria' => "((Account_Name:equals:{$name})and(Website:equals:{$website}))"
            ]);

        if ($response->successful() && isset($response['data'][0]['id'])) {
            return $response['data'][0]['id'];
        }

        // Create new account if not found
        $response = Http::withToken($this->tokenManager->getAccessToken())
            ->post("https://www.zohoapis.{$this->dataCenter}/crm/v2/Accounts", [
                'data' => [[
                    'Account_Name' => $name,
                    'Website' => $website,
                    'Phone' => $phone,
                ]]
            ]);

        if ($response->failed()) {
            throw new \Exception("Failed to create Zoho Account: " . $response->body());
        }

        return $response['data'][0]['details']['id'];
    }

    private function createDeal(string $accountId, string $dealName, string $stage): string
    {
        $response = Http::withToken($this->tokenManager->getAccessToken())
            ->post("https://www.zohoapis.{$this->dataCenter}/crm/v2/Deals", [
                'data' => [[
                    'Deal_Name' => $dealName,
                    'Stage' => $stage,
                    'Account_Name' => [
                        'id' => $accountId
                    ]
                ]]
            ]);

        if ($response->failed()) {
            throw new \Exception("Failed to create Zoho Deal: " . $response->body());
        }

        return $response['data'][0]['details']['id'];
    }
}
