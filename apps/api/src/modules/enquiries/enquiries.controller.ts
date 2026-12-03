import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import { ENQUIRY_STATUSES, enquiryInput, enquiryStatusInput, type EnquiryStatus } from "@cbt/contracts/enquiries";
import { Can, Public } from "../../common/auth/decorators";
import { EnquiriesService } from "./enquiries.service";

@Controller("api/v1")
export class EnquiriesController {
  constructor(private readonly svc: EnquiriesService) {}

  /** Public landing-page contact form. Throttled per client like registration. */
  @Public()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post("enquiries")
  @HttpCode(202)
  submit(@Body() body: unknown) {
    return this.svc.submit(enquiryInput.parse(body));
  }

  // ---- platform owner ----
  @Get("enquiries")
  @Can("approve", "Institute")
  list(@Query("status") status?: string) {
    const s = (ENQUIRY_STATUSES as readonly string[]).includes(status ?? "") ? (status as EnquiryStatus) : undefined;
    return this.svc.list(s);
  }

  @Patch("enquiries/:id")
  @Can("approve", "Institute")
  setStatus(@Param("id", ParseUUIDPipe) id: string, @Body() body: unknown) {
    return this.svc.setStatus(id, enquiryStatusInput.parse(body).status);
  }
}
