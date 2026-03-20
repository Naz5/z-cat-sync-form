<?php

namespace App\DTOs;

use Spatie\LaravelData\Attributes\MapInputName;
use Spatie\LaravelData\Attributes\Validation\In;
use Spatie\LaravelData\Attributes\Validation\Max;
use Spatie\LaravelData\Attributes\Validation\Min;
use Spatie\LaravelData\Attributes\Validation\Url;
use Spatie\LaravelData\Data;

class ZohoData extends Data
{
    public function __construct(
        #[MapInputName('account_name'), Min(2), Max(120)]
        public string $accountName,

        #[Url]
        public string $website,

        #[Min(7), Max(20)]
        public string $phone,

        #[MapInputName('deal_name'), Min(2), Max(120)]
        public string $dealName,

        #[MapInputName('deal_stage'), In(['Qualification', 'Needs Analysis', 'Proposal/Price Quote', 'Closed Won'])]
        public string $dealStage,
    ) {}
}
