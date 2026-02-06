---
sidebar_position: 6
---

# FileUpload

A drag-and-drop file upload component with image preview, progress bar, and validation.

## Location

`src/components/fileUpload/upload.tsx`

## Usage

```tsx
import FileUpload from '@/components/fileUpload/upload';

// Basic file selection
<FileUpload onFileSelect={(file) => setImage(file)} />

// With existing image preview (for edit forms)
<FileUpload
  onFileSelect={(file) => setImage(file)}
  initialImageUrl="https://example.com/image.jpg"
/>

// With upload handler and progress
<FileUpload
  onUpload={async (file, onProgress) => {
    await uploadToServer(file, onProgress);
  }}
/>
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| `onFileSelect` | `(file: File \| null) => void` | Called when file is selected or removed |
| `onUpload` | `(file, onProgress) => Promise<void>` | Optional async upload handler |
| `initialImageUrl` | `string \| null` | Pre-fill with an existing image URL |

## Features

- **Drag & Drop**: Drag files onto the upload zone
- **Click to Browse**: Click the zone to open file picker
- **Image Preview**: Shows preview after selection or from initial URL
- **Remove Button**: X button overlay to remove selected image
- **Progress Bar**: Visual upload progress (when using `onUpload`)
- **Validation**: File type (JPG, PNG only) and size (max 2MB)
- **Error Messages**: Inline error display for invalid files

## File Restrictions

| Rule | Value |
|------|-------|
| Allowed types | `image/jpeg`, `image/png`, `image/jpg` |
| Max file size | 2 MB |
