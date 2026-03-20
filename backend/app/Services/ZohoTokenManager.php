<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class ZohoTokenManager
{
    private string $clientId;
    private string $clientSecret;
    private string $refreshToken;
    private string $dataCenter;

    public function __construct()
    {
        $this->clientId = config('services.zoho.client_id');
        $this->clientSecret = config('services.zoho.client_secret');
        $this->refreshToken = config('services.zoho.refresh_token');
        $this->dataCenter = config('services.zoho.data_center', 'com');
    }

    public function getAccessToken(): string
    {
        return Cache::remember('zoho_access_token', 3500, function () {
            return $this->refreshAccessToken();
        });
    }

    public function refreshAccessToken(): string
    {
        $url = "https://accounts.zoho.{$this->dataCenter}/oauth/v2/token";

        $response = Http::asForm()->post($url, [
            'refresh_token' => $this->refreshToken,
            'client_id' => $this->clientId,
            'client_secret' => $this->clientSecret,
            'grant_type' => 'refresh_token',
        ]);

        if ($response->failed()) {
            throw new \Exception("Failed to refresh Zoho Access Token: " . $response->body());
        }

        return $response->json('access_token');
    }
}
