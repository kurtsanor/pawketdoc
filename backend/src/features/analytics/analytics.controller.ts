import { inject, injectable } from "tsyringe";
import { AnalyticsService } from "./analytics.service.js";
import { NextFunction, Request, Response } from "express";

@injectable()
export class AnalyticsController {
  constructor(
    @inject(AnalyticsService) private analyticsService: AnalyticsService,
  ) {}

  /**
   * Retrieves analytics/dashboard data for a pet owner.
   * @returns a JSON response with the analytics data and a success message.
   */
  getPetOwnerAnalytics = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.userId as string;
      const analytics =
        await this.analyticsService.getPetOwnerAnalytics(userId);
      res.status(200).json({
        message: "Pet owner analytics retrieved successfully",
        data: analytics,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Retrieves analytics/dashboard data for an LGU.
   * @returns a JSON response with the analytics data and a success message.
   */
  getLguAnalytics = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.userId as string;
      const analytics = await this.analyticsService.getLguAnalytics(userId);
      res.status(200).json({
        message: "LGU analytics retrieved successfully",
        data: analytics,
      });
    } catch (error) {
      next(error);
    }
  };
}

