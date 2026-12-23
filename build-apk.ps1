$ErrorActionPreference = "Stop"

$Root = $PSScriptRoot
$SdkRoot = "$env:LOCALAPPDATA\Android\Sdk"
$BuildTools = "$SdkRoot\build-tools\36.0.0"
$PlatformJar = "$SdkRoot\platforms\android-37.0\android.jar"
$JbrRoot = "C:\Program Files\Android\Android Studio\jbr"
$JbrBin = "$JbrRoot\bin"
$env:JAVA_HOME = $JbrRoot
$env:PATH = "$JbrBin;$env:PATH"

$Aapt2 = "$BuildTools\aapt2.exe"
$Aapt = "$BuildTools\aapt.exe"
$D8 = "$BuildTools\d8.bat"
$ZipAlign = "$BuildTools\zipalign.exe"
$ApkSigner = "$BuildTools\apksigner.bat"
$Javac = "$JbrBin\javac.exe"
$Keytool = "$JbrBin\keytool.exe"

$BuildDir = "$Root\android\build"
$DistDir = "$Root\dist"
$WwwAssetDir = "$Root\android\assets\www"

# Clean build folder
if (Test-Path $BuildDir) { Remove-Item -Recurse -Force $BuildDir }
New-Item -ItemType Directory -Force -Path "$BuildDir\res_compiled", "$BuildDir\gen", "$BuildDir\classes", "$BuildDir\dex", $DistDir, $WwwAssetDir | Out-Null

# Sync web assets
Copy-Item -Path "$Root\public\*" -Destination $WwwAssetDir -Recurse -Force

# 1. Compile Android resources
& $Aapt2 compile --dir "$Root\android\res" -o "$BuildDir\res_compiled\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

# 2. Link resources into base unsigned APK + generate R.java (assets added with forward slashes below)
& $Aapt2 link `
    -I $PlatformJar `
    --manifest "$Root\android\AndroidManifest.xml" `
    --java "$BuildDir\gen" `
    -o "$BuildDir\base.apk" `
    "$BuildDir\res_compiled\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

# 3. Compile Java sources
$JavaFiles = @(
    "$BuildDir\gen\com\shielda\cybersafety\R.java",
    "$Root\android\src\com\shielda\cybersafety\MainActivity.java"
)
& $Javac --release 8 -classpath $PlatformJar -d "$BuildDir\classes" @JavaFiles
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

# 4. Convert .class files to classes.dex
$ClassFiles = Get-ChildItem -Path "$BuildDir\classes" -Recurse -Filter "*.class" | ForEach-Object { $_.FullName }
& $D8 --lib $PlatformJar --min-api 24 --output "$BuildDir\dex" @ClassFiles
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

# 5. Add classes.dex and assets/www/* with forward-slash zip entries
Push-Location "$BuildDir\dex"
try {
    Copy-Item "$BuildDir\base.apk" "$BuildDir\unaligned.apk"
    & $Aapt add "$BuildDir\unaligned.apk" "classes.dex"
    if ($LASTEXITCODE -ne 0) { throw "aapt add classes.dex failed" }
} finally {
    Pop-Location
}

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open("$BuildDir\unaligned.apk", [System.IO.Compression.ZipArchiveMode]::Update)
try {
    Get-ChildItem -Path $WwwAssetDir -File -Recurse | ForEach-Object {
        $rel = $_.FullName.Substring($WwwAssetDir.Length + 1).Replace('\', '/')
        $entryName = "assets/www/$rel"
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $entryName) | Out-Null
    }
} finally {
    $zip.Dispose()
}

# 6. Align APK
& $ZipAlign -f 4 "$BuildDir\unaligned.apk" "$BuildDir\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

# 7. Ensure signing keystore exists
$Keystore = "$Root\android\shielda-debug.jks"
if (-not (Test-Path $Keystore)) {
    & $Keytool -genkeypair `
        -keystore $Keystore `
        -storepass shielda123 `
        -keypass shielda123 `
        -alias shieldakey `
        -keyalg RSA `
        -keysize 2048 `
        -validity 10000 `
        -dname "CN=Shielda App, OU=Cyber Safety, O=Shielda, L=Local, ST=NA, C=US"
    if ($LASTEXITCODE -ne 0) { throw "keytool failed" }
}

# 8. Sign APK
$FinalApk = "$DistDir\shielda.apk"
& $ApkSigner sign `
    --ks $Keystore `
    --ks-pass pass:shielda123 `
    --ks-key-alias shieldakey `
    --key-pass pass:shielda123 `
    --out $FinalApk `
    "$BuildDir\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "apksigner failed" }

# 9. Verify APK signature
& $ApkSigner verify --verbose $FinalApk
if ($LASTEXITCODE -ne 0) { throw "apksigner verify failed" }

Write-Host "Successfully built signed APK: $FinalApk"
