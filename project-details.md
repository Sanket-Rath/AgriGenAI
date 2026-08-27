# AgriGenAI — MVP Frontend

Build a responsive web application called **AgriGenAI**, based on the provided reference screenshots.

The application is an agriculture AI advisory/demo platform where a user can select an AI model, upload an agricultural image, run the model, and see the prediction/output.

## 1. Tech Stack

Use:

* React
* Vite
* TypeScript
* Tailwind CSS
* React Router
* Lucide React for icons
* No backend for now
* Use mock prediction data
* Store everything in frontend state

Keep the code clean and componentized so a real ML API can be connected later.

---

# 2. Pages

Create exactly two main pages:

### `/`

Home / Landing page

### `/models`

Models / AI demonstration page

---

# 3. Global Design

Match the supplied screenshots closely.

### Colors

Use an agriculture-inspired green palette:

* Header dark green: `#4B7F1A` approximately
* Light green cards/footer: `#BCE895` approximately
* Primary buttons: blue similar to `#087FF5`
* Background: white
* Secondary panels: light gray `#EEEEEE`
* Text: black / dark gray

Do not over-design the interface. The reference is simple and clean.

### Typography

Use a clean sans-serif font.

Large headings should be bold and prominent.

The application should look like a university/college AI project demo rather than a commercial SaaS dashboard.

---

# 4. Shared Header

Create a reusable `Header` component.

Desktop appearance:

* Full width
* Height approximately 115px
* Dark green background
* "AgriGenAI" on the left
* White text
* Large font, approximately 48px
* Left padding approximately 50px

Clicking "AgriGenAI" should navigate to `/`.

On mobile, reduce the font size and header height appropriately.

---

# 5. Shared Footer

Create a reusable `Footer` component.

Use a light green background.

Include centered links:

* GitHub
* Dataset Link
* THIRD LINK
* FOURTH LINK

Below the links show:

`© Copyright - Company`

The links can initially point to `#`.

Keep the footer visually similar to the reference screenshot.

---

# 6. Home Page

Create the landing page shown in the first screenshot.

## Hero

Below the header:

Large centered heading:

`Welcome to AgriGenAI`

Below it:

`Your Personal Agriculture Advisory System`

The subtitle should use the application's green color.

---

## Three Feature Cards

Create three horizontally aligned cards on desktop.

### Card 1

Title:

`Project Details`

Description:

`Check out the project details such as Problem Statement, Aim of the Project and methodology here`

Button:

`See it Here`

Clicking this can currently show a simple Project Details section/modal or navigate to `/project-details`.

For the MVP, a placeholder page is acceptable.

---

### Card 2

Title:

`Our Models`

Description:

`We have implemented models such as Auto Encoders, Variational AE etc.`

Button:

`Check it Out`

Clicking this must navigate to:

`/models`

---

### Card 3

Title:

`Analysis of Models`

Description:

`All the Metrics of our models are available here`

Button:

`Details`

For MVP, create a placeholder `/analysis` page containing:

`Model Analysis`

and a message:

`Model metrics will be available here.`

---

## Card Styling

Each card should:

* Have a light green background
* Have a thin black border
* Have approximately equal width
* Have enough vertical padding
* Center-align the content
* Have a blue rectangular button
* Have subtle hover behavior

Desktop layout should resemble:

```text
[ Project Details ]    [ Our Models ]    [ Analysis of Models ]
```

On mobile, stack them vertically.

---

# 7. Models Page

Create the second screenshot as `/models`.

At the top:

Large centered heading:

`See our Models in Action`

Below it create model-selection tabs/buttons.

Tabs:

1. `Auto Encoder`
2. `Variational AE`
3. `Model #3`
4. `Model #4`
5. `Model #5`

The first model should be selected by default.

---

# 8. Model Selection

Create a reusable `ModelTabs` component.

When a tab is clicked:

* Change the active model
* Update the model name
* Update the prediction mock data
* Keep the rest of the interface unchanged

The selected model should have a visually obvious active state.

For MVP, all five models can use the same upload/prediction interface.

---

# 9. Model Workspace

Below the tabs show:

```text
                 Model Name
```

Replace `Model Name` dynamically with:

* Auto Encoder
* Variational AE
* Model #3
* Model #4
* Model #5

Below this create a three-column layout.

```text
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│   Input Image    │  │    Prediction    │  │  Output Image   │
│                  │  │                  │  │                  │
│   [ image ]      │  │ prediction text  │  │   [ image ]      │
│                  │  │                  │  │                  │
│     [Start]      │  │                  │  │                  │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

---

# 10. Input Image Panel

Create a reusable `ImageUploader` component.

Panel background should be light gray.

Heading:

`Input Image`

Initially show a placeholder image area.

Use a simple image placeholder icon from Lucide React.

The image area should resemble the screenshot:

* White background
* Black border
* Approximately square
* Centered inside the panel

Below it show:

`Start`

button.

---

# 11. Image Upload Behavior

Clicking the image placeholder should open a file selector.

Accept:

* `.jpg`
* `.jpeg`
* `.png`
* `.webp`

After the user selects an image:

* Show the uploaded image in the preview area
* Replace the placeholder

Also allow clicking the image again to select another image.

---

# 12. Start Button

Initially the button should be enabled only after an image has been selected.

When clicked:

1. Show loading state:
   `Processing...`

2. Wait approximately 1–1.5 seconds using a mock async function.

3. Display a mock prediction.

4. Display a mock output image.

Do NOT implement actual machine learning yet.

Create the mock model function in a separate file so it can later be replaced by an API request.

Example:

```ts
async function runModel(modelName: string, image: File) {
  await new Promise(resolve => setTimeout(resolve, 1200));

  return {
    prediction: "Healthy Crop",
    confidence: 94.2,
    outputImage: image
  };
}
```

---

# 13. Prediction Panel

Create a reusable `PredictionPanel`.

Heading:

`Prediction`

Initially show:

`Upload an image and click Start to get a prediction.`

After processing, show something similar to:

```text
Prediction

Healthy Crop

Confidence: 94.2%
```

Use different mock predictions depending on the selected model.

Example:

### Auto Encoder

`Healthy Crop`

Confidence: `94.2%`

### Variational AE

`Mild Crop Stress`

Confidence: `87.6%`

### Model #3

`Leaf Disease Detected`

Confidence: `91.3%`

### Model #4

`Healthy Crop`

Confidence: `89.8%`

### Model #5

`Nutrient Deficiency`

Confidence: `84.7%`

These are only mock values.

---

# 14. Output Image Panel

The third panel should be titled:

`Output Image`

Before processing, display the same image placeholder style as the screenshot.

After processing, display the output image.

For the MVP, simply display the uploaded image as the output image.

Later this component will display the image returned by the actual ML model.

---

# 15. State Management

Do not introduce Redux or another large state-management library.

Use React state.

Main state:

```ts
activeModel
selectedImage
previewUrl
prediction
confidence
outputImage
isProcessing
```

Reset prediction/output when:

* User uploads a new image
* User changes the model

---

# 16. Component Structure

Use this approximate structure:

```text
src/
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ModelTabs.tsx
│   ├── ImageUploader.tsx
│   ├── PredictionPanel.tsx
│   ├── OutputImage.tsx
│   └── FeatureCard.tsx
│
├── pages/
│   ├── Home.tsx
│   ├── Models.tsx
│   ├── ProjectDetails.tsx
│   └── Analysis.tsx
│
├── services/
│   └── modelService.ts
│
├── data/
│   └── models.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

---

# 17. Model Data

Keep model information in:

`src/data/models.ts`

Example:

```ts
export const models = [
  {
    id: "auto-encoder",
    name: "Auto Encoder",
    prediction: "Healthy Crop",
    confidence: 94.2
  },
  {
    id: "variational-ae",
    name: "Variational AE",
    prediction: "Mild Crop Stress",
    confidence: 87.6
  },
  {
    id: "model-3",
    name: "Model #3",
    prediction: "Leaf Disease Detected",
    confidence: 91.3
  },
  {
    id: "model-4",
    name: "Model #4",
    prediction: "Healthy Crop",
    confidence: 89.8
  },
  {
    id: "model-5",
    name: "Model #5",
    prediction: "Nutrient Deficiency",
    confidence: 84.7
  }
];
```

---

# 18. Routing

Use React Router.

Routes:

```text
/                  → Home
/models            → Models
/project-details   → Project Details
/analysis          → Analysis
```

The Header should be present on all pages.

The Footer should be present on all pages.

---

# 19. Responsive Design

The screenshots are desktop designs, but make the MVP responsive.

Desktop:

* 1440px screenshot should closely resemble the reference
* Three cards on Home
* Three columns on Models
* Five model tabs in one row

Tablet:

* Cards can become two columns
* Model workspace can become two columns

Mobile:

* Feature cards stack
* Model tabs can horizontally scroll
* Input, prediction and output panels stack vertically
* Header text becomes smaller
* Footer links can wrap

Do not allow horizontal page overflow.

---

# 20. Visual Accuracy

Use the supplied screenshots as the visual reference.

Important characteristics to preserve:

* Large whitespace
* Simple green/white visual language
* Dark green header
* Light green cards
* Blue buttons
* Thin borders
* Large centered headings
* Minimal shadows
* No gradients
* No excessive rounded corners
* No unnecessary animations

The goal is to reproduce the reference UI, not redesign it.

---

# 21. MVP Acceptance Criteria

The MVP is complete when:

* [ ] Home page visually resembles screenshot 1
* [ ] Models page visually resembles screenshot 2
* [ ] Header navigation works
* [ ] "Check it Out" opens Models page
* [ ] All five model tabs work
* [ ] User can upload an image
* [ ] Uploaded image appears in the input panel
* [ ] Start button runs a mock prediction
* [ ] Loading state is displayed
* [ ] Prediction and confidence appear
* [ ] Output image appears
* [ ] Changing models changes the mock prediction
* [ ] Project Details route works
* [ ] Analysis route works
* [ ] Footer is present
* [ ] Layout works on mobile
* [ ] No console errors
* [ ] No TypeScript errors

---

# 22. Important Implementation Rule

Do not spend time implementing real AI/ML functionality.

The architecture should make it easy to replace:

```ts
runModel()
```

with:

```text
POST /api/predict
```

later.

For now, the objective is a **fully functional frontend prototype that matches the two reference screens and demonstrates the complete user journey**:

```text
Home
  ↓
Our Models
  ↓
Select Model
  ↓
Upload Agricultural Image
  ↓
Start
  ↓
Processing
  ↓
Prediction + Confidence + Output Image
```

After implementation, run the application, check both `/` and `/models`, and fix any layout, spacing, responsiveness, TypeScript, or console issues before considering the MVP complete.
