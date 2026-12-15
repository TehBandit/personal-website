# Render a social card using the project's blue droplet and typography.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$repositoryPath = Split-Path -Parent $PSScriptRoot
$outputPath = Join-Path $repositoryPath 'public\social\pressure-wash-world.png'
$canvas = New-Object System.Drawing.Bitmap(1200, 630)
$graphics = [System.Drawing.Graphics]::FromImage($canvas)
$blue = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#1685c5'))
$ink = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#163344'))
$muted = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#526777'))
$line = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml('#c9dce5'), 2)
$heading = New-Object System.Drawing.Font('Arial', 70, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$body = New-Object System.Drawing.Font('Arial', 30, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$label = New-Object System.Drawing.Font('Arial', 23, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$droplet = New-Object System.Drawing.Drawing2D.GraphicsPath
try {
  $graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#f4f9fc'))
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $droplet.AddBezier(1030, 180, 1008, 224, 946, 286, 946, 335)
  $droplet.AddBezier(946, 335, 946, 444, 1114, 444, 1114, 335)
  $droplet.AddBezier(1114, 335, 1114, 286, 1052, 224, 1030, 180)
  $droplet.CloseFigure()
  $graphics.FillPath($blue, $droplet)
  $graphics.DrawString('A PROJECT BY MARCUS TAYLOR', $label, $blue, 70, 65)
  $graphics.DrawString('Pressure', $heading, $ink, 64, 160)
  $graphics.DrawString('Wash World', $heading, $ink, 64, 244)
  $graphics.DrawString('Guides. Equipment. Local pros.', $body, $muted, 70, 370)
  $graphics.DrawString('Manuals, replacement parts, and training resources.', $label, $muted, 70, 424)
  $graphics.DrawLine($line, 70, 515, 1130, 515)
  $graphics.DrawString('pressurewashworld.com', $label, $blue, 70, 550)
  $graphics.DrawString('marcustaylor.org', $label, $muted, 928, 550)
  $canvas.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
} finally {
  $droplet.Dispose()
  $heading.Dispose()
  $body.Dispose()
  $label.Dispose()
  $blue.Dispose()
  $ink.Dispose()
  $muted.Dispose()
  $line.Dispose()
  $graphics.Dispose()
  $canvas.Dispose()
}
