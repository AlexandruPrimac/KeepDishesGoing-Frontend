import {useMutation} from "@tanstack/react-query";
import type {ScheduleRequest} from "../../../services/scheduleService.ts";
import {scheduleDishPublish} from "../../../services/scheduleService.ts";

export function useSchedulePublish() {
    return useMutation({
        mutationFn: ({
                         restaurantId,
                         schedule,
                     }: {
            restaurantId: string;
            schedule: ScheduleRequest;
        }) => scheduleDishPublish(restaurantId, schedule),
    });
}
