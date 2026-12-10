export const EMAIL = "your-email@example.com";
export const projects = [
  ["talking-head-reel", "Talking Head Reel", "Video", "A speaker-led vertical edit with captions and clean cuts."],
  ["product-promo", "Product Promotional Video", "Video", "A short promo that highlights product features with music."],
  ["cinematic-short", "Cinematic Short Video", "Video", "A mood-driven short with color correction and transitions."],
  ["data-entry", "Customer Data Entry", "Excel", "Customer records entered into a structured sheet."],
  ["data-cleaning", "Customer Data Cleaning", "Excel", "Duplicates removed and formats made consistent."],
  ["sales-report", "Sales Report", "Excel", "A basic summary of sample sales data."],
].map(([slug, title, type, text]) => ({ slug, title, type, text }));
export const services = [
  ["Video Editing", ["Instagram Reels", "YouTube Shorts", "Talking-head videos", "Product promos", "Social media videos", "Captions and subtitles", "Smooth transitions", "Basic color correction", "Music sync"]],
  ["Excel Data Services", ["Data entry", "Data cleaning", "Duplicate removal", "Data formatting", "Data organization", "Spreadsheet management", "Basic sales reports", "Accuracy checking"]],
];
