import {useMutation} from "@tanstack/react-query";
import type {ScheduleRequest} from "../services/scheduleService";
import {scheduleDishPublish} from "../services/scheduleService";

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
