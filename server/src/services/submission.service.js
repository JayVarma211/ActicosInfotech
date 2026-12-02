import { DemoBookingModel } from '../models/demoBooking.model.js';
import { ContactInquiryModel } from '../models/contactInquiry.model.js';
import { CareerApplicationModel } from '../models/careerApplication.model.js';
import { MailService } from './mail.service.js';

export const SubmissionService = {
  async submitDemoBooking(payload) {
    const saved = await DemoBookingModel.create(payload);
    const emailStatus = await MailService.sendDemoEmails(saved);
    return { record: saved, emailStatus };
  },

  async listDemoBookings(limit) {
    return DemoBookingModel.findAll(limit);
  },

  async submitContactInquiry(payload) {
    const saved = await ContactInquiryModel.create(payload);
    const emailStatus = await MailService.sendContactEmails(saved);
    return { record: saved, emailStatus };
  },

  async listContactInquiries(limit) {
    return ContactInquiryModel.findAll(limit);
  },

  async submitCareerApplication(payload) {
    const saved = await CareerApplicationModel.create(payload);
    const emailStatus = await MailService.sendCareerEmails(saved);
    return { record: saved, emailStatus };
  },

  async listCareerApplications(limit) {
    return CareerApplicationModel.findAll(limit);
  },
};
