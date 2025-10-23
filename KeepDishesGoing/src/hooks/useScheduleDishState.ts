import {useMutation} from "@tanstack/react-query";
import {api} from "../services/api.ts";

type DishAction = {
    dishId: number;
    type: "PUBLISH" | "UNPUBLISH";
};

export type ScheduleRequest = {
    runAt: string; // ISO datetime
    actions: DishAction[];
};

export function useSchedulePublish() {
    return useMutation({
        mutationFn: async ({
                               restaurantId,
                               schedule,
                           }: {
            restaurantId: string;
            schedule: ScheduleRequest;
        }) => {
            await api.post(
                `/api/restaurants/${restaurantId}/menu/dishes/schedule-publish`,
                schedule
            );
        },
    });
}
