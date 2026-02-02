from PIL import Image, ImageDraw, ImageFont
import os

def add_text_to_image(image_path, output_path):
    # Open the image
    img = Image.open(image_path)
    
    # Create a drawing object
    draw = ImageDraw.Draw(img)
    
    # Define the text to add
    text = """Every Child, Every Dream, Every Future. 🌟

This International Day of Education, we aren’t just celebrating books and classrooms—we are celebrating the heartbeat of a more resilient Sindh.
At Max Green Skill Development Organization, we believe that education is a symphony, and every partner plays a vital note. From the dedicated teachers in our villages to the innovative schools and supportive communities, we are building something extraordinary, together.

Why We Believe in This Mission:
• Shared Responsibility: Education isn't a solo journey; it's a collective promise we keep to our children.
• Empowering Learning: Beyond rote memorization, we are nurturing critical thinking, creativity, and the spark of lifelong learning.
• A Brighter Sindh: Every skill learned today is a brick in the foundation of a more prosperous tomorrow.

To our development partners, our tireless educators, and the communities standing with us: Thank you. Your commitment is the bridge between a student's potential and their success.

Join the Movement
Let's continue to innovate, collaborate, and ensure that no learner is left behind. Because when we educate together, we rise together. 🌏✨

#InternationalDayOfEducation2026 #EducationForAll #LNFE #SindhEducation #MAXGREEN #SindhGovernment #NAVTTC"""
    
    # Try to use a default font
    try:
        # Attempt to use a common font on Windows
        font = ImageFont.truetype("arial.ttf", 20)
    except:
        # If that fails, use the default font
        font = ImageFont.load_default()
    
    # Calculate text size and position
    # For better positioning, we'll put the text at the bottom
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    # Position the text at the bottom of the image
    x = (img.width - text_width) // 2  # Center horizontally
    y = img.height - text_height - 20  # 20 pixels from the bottom
    
    # Draw a semi-transparent background for the text
    padding = 10
    rect_x1 = x - padding
    rect_y1 = y - padding
    rect_x2 = x + text_width + padding
    rect_y2 = y + text_height + padding
    
    # Draw a semi-transparent rectangle behind the text
    overlay = Image.new('RGBA', img.size, (0, 0, 0, 0))
    overlay_draw = ImageDraw.Draw(overlay)
    overlay_draw.rectangle([rect_x1, rect_y1, rect_x2, rect_y2], fill=(0, 0, 0, 180))  # Semi-transparent black
    
    # Composite the overlay onto the original image
    img_with_overlay = Image.alpha_composite(img.convert('RGBA'), overlay)
    img = img_with_overlay.convert('RGB')
    
    # Redraw the text on the modified image
    draw = ImageDraw.Draw(img)
    draw.text((x, y), text, fill=(255, 255, 255), font=font)
    
    # Save the modified image
    img.save(output_path)
    print(f"Text added to image successfully. Saved as {output_path}")

if __name__ == "__main__":
    image_path = r"C:\Users\a\Documents\Max_Green_Skills_Dot_0003\Images\619395661_1273477464837578_456135803251369452_n.jpg"
    output_path = r"C:\Users\a\Documents\Max_Green_Skills_Dot_0003\Images\619395661_1273477464837578_456135803251369452_n_with_text.jpg"
    
    add_text_to_image(image_path, output_path)