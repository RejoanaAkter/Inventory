import { Injectable } from '@nestjs/common';
import cloudinary from '../config/cloudinary.config';

@Injectable()
export class UploadsService {
  async uploadImage(
    file: Express.Multer.File,
    folder: string,
  ) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
        },
        (error, result) => {
          if (error) {
            reject(error);
            return;
          }

          resolve({
            url: result?.secure_url,
            publicId: result?.public_id,
          });
        },
      );

      uploadStream.end(file.buffer);
    });
  }
}