<x-mail::message>
# {{ $strings['greeting'] }}

{{ $strings['intro'] }}

<x-mail::panel>
# {{ $code }}
</x-mail::panel>

{{ str_replace(':minutes', (string) $minutes, $strings['expiry']) }}

{{ $strings['ignore'] }}

**{{ $strings['never'] }}**

<x-mail::subcopy>
Noor Textile — {{ config('noor.support.phone') }}
</x-mail::subcopy>
</x-mail::message>
