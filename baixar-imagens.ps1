# Baixa as imagens do site atual da Accept Bar para a pasta img
$base = "https://assets.zyrosite.com/cdn-cgi/image/format=auto,fit=crop/YNqPrqOMJVSQMOWJ"
$dest = Join-Path $PSScriptRoot "img"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$files = @(
 "1377-mk3qq4XapVFpzDa6.JPG",
 "accept-logo-branca-m5KLbKNxLetRakM2.png",
 "0-6-4-Yg2q92eDDXTMNLQv.jpg",
 "41269d2e-4f1b-422e-bfb4-77884f5f02f7-dJo5Llv26Mu6B68n.JPG",
 "cerimonialwp-493-AE0a40k6XytLBZlm.jpg",
 "img_1697-AE0aaNxGwLtgjlWL.jpg",
 "138---ca3pia_-brugrilloo-dJo55Pp9zyFXM8nY.jpg",
 "img_0257-m2WanBQJW7sDWgqG.JPG",
 "58f5f8fb-33d0-4254-ab34-754680ab9bd3-A3QOjE13Kofy4wBr.JPG",
 "113_mg_0566-mp8qq4OREpca4pex.jpg",
 "decoraassapso-141--2-dOq8vl8DpziylkpX.jpg",
 "rt_mef-234-YD0BBq5Q6NCZLoW3.jpg"
)
foreach ($f in $files) {
  Write-Host "Baixando $f"
  Invoke-WebRequest -Uri "$base/$f" -OutFile (Join-Path $dest $f)
}
Write-Host "Pronto! $($files.Count) imagens em $dest"
