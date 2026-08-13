# PDF Download Setup Guide

## Overview
The download functionality has been implemented using a reusable `DownloadButton` component that works across all pages (Notes, Resources, PYQs).

## How It Works

### 1. The DownloadButton Component
Located at: `src/app/components/ui/download-button.tsx`

This component:
- Takes a file path and file name
- Fetches the PDF from your server
- Triggers a browser download
- Handles errors gracefully

### 2. Usage Example

```tsx
import { DownloadButton } from '@/app/components/ui/download-button';

<DownloadButton
  fileName="Notes-Unit1.pdf"
  filePath="/pdfs/notes/english-1/unit-1.pdf"
  label="Download PDF"
  size="sm"
/>
```

## Setup Instructions

### Step 1: Create PDF Directories
Create the following folder structure in your project:

```
public/
├── pdfs/
│   ├── notes/
│   │   ├── english-1/
│   │   ├── indian-history/
│   │   ├── political-science-1/
│   │   └── ... (one for each subject)
│   ├── resources/
│   │   ├── bare-acts/
│   │   ├── templates/
│   │   └── (other resources)
│   └── pyqs/
│       ├── 2024/
│       ├── 2025/
│       └── ... (one for each year)
```

### Step 2: Place Your PDFs
Place your PDF files in the corresponding directories:

- **Notes PDFs**: `public/pdfs/notes/[subject-name]/[unit-name].pdf`
- **Resources PDFs**: `public/pdfs/resources/bare-acts/[act-name].pdf`
- **PYQs PDFs**: `public/pdfs/pyqs/[year]/[subject-name]-[exam-type].pdf`

### Step 3: File Naming Convention
The filePath is auto-generated from the content. Examples:

**Notes:**
```
Subject: "English - I", Unit: "Unit 1: Grammar I"
→ filePath: /pdfs/notes/english-i/unit-1-grammar-i.pdf
```

**Resources:**
```
Act: "Indian Contract Act, 1872"
→ filePath: /pdfs/resources/bare-acts/indian-contract-act-1872.pdf
```

**PYQs:**
```
Subject: "English - I", Year: "2025", Type: "Mid Exam"
→ filePath: /pdfs/pyqs/2025/english-i-mid-exam.pdf
```

## Why This Approach?

✅ **Reusable Component**: One component used everywhere
✅ **Centralized PDFs**: All files in one place (`public/pdfs/`)
✅ **No Backend Needed**: Works directly with static files
✅ **Easy to Maintain**: Simple to add/remove PDFs
✅ **Performance**: Browser handles download, not your app
✅ **Scalable**: Works for any number of PDFs

## Alternative: With Backend/CMS

If you want to store PDFs in a database or cloud storage later:

1. Replace the `filePath` with API endpoints
2. Example: `/api/pdfs/notes/english-1/unit-1`
3. Backend returns the PDF binary data
4. The component code remains the same!

```tsx
// Change only the filePath in each page
filePath={`/api/download?id=${noteId}`}
// Component code stays the same
```

## Testing the Download

1. Place a test PDF in `public/pdfs/notes/test/` folder
2. Update the filePath in Notes.tsx temporarily
3. Click the Download button
4. Verify the PDF downloads correctly

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Download failed" | Check if PDF file exists in correct path |
| CORS error | Ensure PDFs are in `public/` folder |
| 404 error | Verify file path matches exactly |
| Large files slow | Consider compressing PDFs or using cloud storage |

## Future Enhancements

- Add Progress Bar for large downloads
- Preview functionality (embed PDFs)
- Download multiple PDFs as ZIP
- Track download statistics
- Cloud storage integration (AWS S3, Firebase)
