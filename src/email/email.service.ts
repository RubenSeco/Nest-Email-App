import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './entities/message.entity';

@Injectable()
export class EmailService {
  constructor(
    @InjectRepository(Message)
    private messageRepo: Repository<Message>,
  ) {}

  private transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'TUCORREO@gmail.com',
      pass: 'TU_APP_PASSWORD',
    },
  });

  async sendMail(name: string, fromEmail: string, messageText: string): Promise<void> {
    const mailOptions = {
      from: fromEmail,
      to: 'DESTINATARIO@gmail.com',
      subject: `Nuevo mensaje de ${name}`,
      text: messageText,
    };

    await this.transporter.sendMail(mailOptions);

    const message = this.messageRepo.create({
      name,
      email: fromEmail,
      message: messageText,
    });
    await this.messageRepo.save(message);
  }
}
