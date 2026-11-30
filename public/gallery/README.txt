Drop your work-gallery photos and clips in this folder, then add one line to the
matching list in src/lib/content.ts (the workGalleries block):

  { image: "/gallery/market-night-1.jpg", alt: "Short description of the photo" },

The name in quotes must match the file name exactly, including the .jpg or .png
ending. Any shape or size works. You can add as many lines as you like.

To add a clip instead of a still, drop an MP4 here and give the entry a `video`
line as well. The `image` line is the poster frame shown before it plays:

  { image: "/gallery/market-night-1.jpg", video: "/gallery/market-night.mp4",
    alt: "Short description of the clip" },

placeholder-clip.mp4 is a sample clip used by the Night Market Pop-up gallery.
Delete that entry and this file once you have real footage.
