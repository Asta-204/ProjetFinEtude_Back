import { Injectable } from '@nestjs/common';
import * as multer from 'multer';
import { diskStorage } from 'multer';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class LogicUploadFilesService {
  storage = diskStorage({
    destination: (req, file, cb) => {
      // Utiliser l'ID de l'utilisateur pour créer un dossier spécifique
    //   const userId = req.user?.userId || 'default';
    console.log(process.cwd()+"ek");
    
      const uploadPath = path.join(process.cwd(), 'uploads');

      // Vérifier si le dossier existe, sinon le créer
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }

      console.log('Upload Path:', uploadPath);
      cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, `${file.originalname}-${uniqueSuffix}`);
    },
  });
  
}
