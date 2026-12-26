import { getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";
import firebaseApp from "../config/firebase";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

const validateImageFile = (file: File) => {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("Only JPG, PNG, WEBP, and GIF images are allowed");
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Each image must be 5MB or smaller");
  }
};

export const uploadFilesToFirebaseAndReturnUrls = async (files: File[]) => {
  if (!files.length) {
    return [];
  }

  const storage = getStorage(firebaseApp);
  const uploadedRefs = await Promise.all(
    files.map((file) => {
      validateImageFile(file);
      const uniqueName = `${Date.now()}-${crypto.randomUUID()}-${file.name}`;
      const fileRef = ref(storage, `images/${uniqueName}`);
      return uploadBytes(fileRef, file);
    })
  );

  return Promise.all(uploadedRefs.map((uploaded) => getDownloadURL(uploaded.ref)));
};
