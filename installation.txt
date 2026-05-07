### 1. Add the Script to your Assets
*   **What it means:** You need to upload the JavaScript file so your theme can use it to filter the native gallery.
*   **How to do it:**
    1. Go to your Shopify Admin > **Online Store > Themes**.
    2. Click the `...` button next to your active theme and select **Edit code**.
    3. Scroll down to the **Assets** folder on the left sidebar and click **Add a new asset**.
    4. Click **Create a blank file**, name it `variant-images.js`, and click **Done**.
    5. Paste the entire code from the LiquidShop `variant-images.js` file into this new file and click **Save**.

### 2. Add the Liquid Section to your Theme
*   **What it means:** You need to add the hidden configuration block to your theme's sections.
*   **How to do it:** 
    1. In the same **Edit code** window, scroll to the **Sections** folder and click **Add a new section**.
    2. Name it `variant-images` (Shopify will automatically add `.liquid` to the end).
    3. Paste the entire code from the LiquidShop `section-variant-images.liquid` file into this new file and click **Save**.

### 3. Turn it on in your Theme Editor
*   **What it means:** You need to activate the script on your product pages using the visual editor. (Note: This is a "headless" script, meaning it won't show any custom UI, it just silently powers your existing gallery!)
*   **How to do it:**
    1. Go back to **Online Store > Themes** and click the green **Customize** button.
    2. At the top center dropdown, navigate to a **Products** template (e.g., Default product).
    3. On the left sidebar, click **Add section** (usually at the bottom of the Template group).
    4. Search for **Variant Image Automator** and add it. 
    5. Click **Save**. The script is now actively monitoring your variant selections.

### 4. Tag your Images with Alt Text
*   **What it means:** The script needs to know which images belong to which variant. It uses Shopify's built-in "Alt Text" feature to do this.
*   **How to do it:**
    1. Go to **Products** in your Shopify admin and open a product.
    2. Scroll down to the **Media** section where your product images are.
    3. Click on an image to open it.
    4. On the right side, click **Add alt text**.
    5. Type the exact name of the variant option (e.g., if you have a variant option called "Color" with a value of "Red", you type `Red` in the alt text box).
    6. Now, when a customer selects the "Red" variant, the script will automatically hide all images except the ones with "Red" in the alt text!