# Render the typography-based social card from the app's original logo and fonts.
# Run from any directory with Windows PowerShell. No service or app build needed.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$repositoryPath = Split-Path -Parent $PSScriptRoot
$assetDirectory = Join-Path $repositoryPath 'public\due-or-die'
$canvas = New-Object System.Drawing.Bitmap(1200, 630)
$graphics = [System.Drawing.Graphics]::FromImage($canvas)
$fonts = New-Object System.Drawing.Text.PrivateFontCollection
$fonts.AddFontFile((Join-Path $assetDirectory 'fonts\display.ttf'))
$fonts.AddFontFile((Join-Path $assetDirectory 'fonts\body.ttf'))
$foreground = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#f5f6f2'))
$mint = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#78c79b'))
$consequence = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#ff5c68'))
$muted = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#adb5ae'))
$line = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml('#2b342e'), 2)
$heading = New-Object System.Drawing.Font($fonts.Families[1], 80, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$label = New-Object System.Drawing.Font($fonts.Families[1], 24, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$body = New-Object System.Drawing.Font($fonts.Families[0], 28, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$logo = [System.Drawing.Image]::FromFile((Join-Path $assetDirectory 'icon.png'))
try {
  $graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#080a09'))
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.DrawImage($logo, 63, 51, 58, 58)
  $graphics.DrawString('due or die.', $label, $foreground, 135, 63)
  $graphics.DrawString('THE TO-DO APP THAT BITES BACK', $label, $mint, 68, 164)
  $graphics.DrawString('Miss a deadline.', $heading, $foreground, 60, 220)
  $graphics.DrawString('Get punished.', $heading, $consequence, 60, 310)
  $graphics.DrawString('Optional punishment. Very real consequences.', $body, $muted, 68, 435)
  $graphics.DrawEllipse($line, 870, 130, 360, 360)
  $graphics.DrawImage($logo, 895, 205, 230, 230)
  $graphics.DrawLine($line, 70, 527, 1130, 527)
  $graphics.DrawString('Available for iPhone', $label, $foreground, 68, 554)
  $graphics.DrawString('marcustaylor.org/DueOrDie', $label, $muted, 766, 554)
  $canvas.Save((Join-Path $assetDirectory 'social-preview.png'), [System.Drawing.Imaging.ImageFormat]::Png)
} finally {
  $logo.Dispose()
  $heading.Dispose()
  $label.Dispose()
  $body.Dispose()
  $foreground.Dispose()
  $mint.Dispose()
  $consequence.Dispose()
  $muted.Dispose()
  $line.Dispose()
  $fonts.Dispose()
  $graphics.Dispose()
  $canvas.Dispose()
}
