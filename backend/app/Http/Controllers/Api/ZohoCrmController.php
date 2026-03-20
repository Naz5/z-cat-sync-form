<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\DTOs\ZohoData;
use App\Services\ZohoCrmService;
use Illuminate\Http\JsonResponse;

class ZohoCrmController extends Controller
{
    private ZohoCrmService $zohoService;

    public function __construct(ZohoCrmService $zohoService)
    {
        $this->zohoService = $zohoService;
    }

    /**
     * @OA\Post(
     *     path="/zoho-integration",
     *     summary="Synchronize data with Zoho CRM",
     *     description="Creates or updates an Account in Zoho CRM and links a new Deal to it.",
     *     tags={"Integration"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"account_name", "website", "phone", "deal_name", "deal_stage"},
     *             @OA\Property(property="account_name", type="string", example="CRMOZ", minLength=2, maxLength=120),
     *             @OA\Property(property="website", type="string", format="url", example="https://crmoz.com"),
     *             @OA\Property(property="phone", type="string", example="+1234567890", minLength=7, maxLength=20),
     *             @OA\Property(property="deal_name", type="string", example="Big Deal", minLength=2, maxLength=120),
     *             @OA\Property(property="deal_stage", type="string", enum={"Qualification", "Needs Analysis", "Proposal/Price Quote", "Closed Won"}, example="Qualification")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Integration successful",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="data", type="object",
     *                 @OA\Property(property="account_id", type="string", example="51234567890"),
     *                 @OA\Property(property="deal_id", type="string", example="51234567891"),
     *                 @OA\Property(property="account_url", type="string", example="https://crm.zoho.com/..."),
     *                 @OA\Property(property="deal_url", type="string", example="https://crm.zoho.com/...")
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error"
     *     ),
     *     @OA\Response(
     *         response=500,
     *         description="Zoho API error"
     *     )
     * )
     */
    public function __invoke(ZohoData $data): JsonResponse
    {
        try {
            $result = $this->zohoService->processIntegration($data);
            return response()->json([
                'success' => true,
                'data' => $result
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }
}
