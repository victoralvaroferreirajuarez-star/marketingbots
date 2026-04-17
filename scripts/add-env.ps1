$env_file = @"
PEAKERR_USERNAME=victoralvaroferreira
"@

$env_file | Out-File -FilePath "$env:TEMP\vercel_env.txt" -Encoding UTF8

Write-Host "Adding PEAKERR_USERNAME to Vercel..."
vercel env add PEAKERR_USERNAME production 2>&1 <<< "victoralvaroferreira"
