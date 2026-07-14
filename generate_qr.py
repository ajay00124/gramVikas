import qrcode
import os

# URL to encode
url = "http://10.232.168.197:5173"

# Create QR code instance
qr = qrcode.QRCode(
    version=1,
    error_correction=qrcode.constants.ERROR_CORRECT_L,
    box_size=10,
    border=4,
)
qr.add_data(url)
qr.make(fit=True)

# Create an image from the QR Code instance
img = qr.make_image(fill_color="black", back_color="white")

# Define the output path in the artifacts directory
artifact_dir = r"C:\Users\pujit\.gemini\antigravity\brain\30b708d3-dc2d-4df8-9b04-6565d251d86f"
output_path = os.path.join(artifact_dir, "mobile_access_qr.png")

# Save the image
img.save(output_path)
print(f"QR Code saved to {output_path}")
