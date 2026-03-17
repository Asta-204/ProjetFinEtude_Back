import { Injectable } from '@nestjs/common';
import { CreateEmailDto } from './dto/create-email.dto';
import { UpdateEmailDto } from './dto/update-email.dto';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
    constructor(private readonly configService: ConfigService) {}
  
//  async sendEmail(createEmailDto: CreateEmailDto) {
//     const {email, textarea}= createEmailDto;
//       const emails = await this.mailerService
//         .sendMail({
//           to: 'kekeli.akagbor@gmail.com', // list of receivers
//           from: email, // sender address
//           subject: 'Testing Nest MailerModule ✔', // Subject line
//           text: textarea, // plaintext body
//           // html: '<b>welcome</b>', // HTML body content
//         })
//         .then(() => {})
//         .catch(() => {});
    
//     // return 'This action adds a new email';
//   }

  emailTransport() {
    const transporter = nodemailer.createTransport({
      host: this.configService.get<string>('EMAIL_HOST'),
      port: this.configService.get<number>('PORT'),
      secure: false,
      auth: {
        user: this.configService.get<string>('EMAIL_USER'),
        pass: this.configService.get<string>('EMAIL_PASSWORD'),
      },
    });

    return transporter;
  }

  async sendEmail(createEmailDto: CreateEmailDto) {
    const { email, textarea } = createEmailDto;

    const transport = this.emailTransport();

    const options: nodemailer.SendMailOptions = {
      from: this.configService.get<string>('EMAIL_USER'),
      to: email,
      subject: "AKWABA CI",
      text: textarea,
    };
    try {
      await transport.sendMail(options);
      console.log('Email sent successfully');
    } catch (error) {
      console.log('Error sending mail: ', error);
    }
  }

  findAll() {
    return `This action returns all email`;
  }

  findOne(id: number) {
    return `This action returns a #${id} email`;
  }

  update(id: number, updateEmailDto: UpdateEmailDto) {
    return `This action updates a #${id} email`;
  }

  remove(id: number) {
    return `This action removes a #${id} email`;
  }
}
