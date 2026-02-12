import { diskStorage } from 'multer';

export const projectStorage = diskStorage({
  destination: './uploads/projects',
  filename: (req, file, cb) => {
    const name = Date.now() + '-' + file.originalname;
    cb(null, name);
  },
});

export const plotStorage = diskStorage({
  destination: './uploads/plots',
  filename: (req, file, cb) => {
    const name = Date.now() + '-' + file.originalname;
    cb(null, name);
  },
});
