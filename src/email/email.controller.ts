import { Controller, Post, Body } from '@nestjs/common';
import { EmailService } from './email.service';
import { SendEmailDto } from './dto/send-email.dto';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('send')
  async sendEmail(@Body() dto: SendEmailDto) {
    await this.emailService.sendMail(dto.name, dto.email, dto.message);
    return { success: true, message: 'Correo enviado correctamente' };
  }
}
