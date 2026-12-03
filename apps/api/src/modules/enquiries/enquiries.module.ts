import { Module } from "@nestjs/common";
import { EnquiriesController } from "./enquiries.controller";
import { EnquiriesService } from "./enquiries.service";

/** Landing-page contact form and the platform owner's enquiry inbox. */
@Module({ controllers: [EnquiriesController], providers: [EnquiriesService] })
export class EnquiriesModule {}
