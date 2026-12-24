import { App, Button, Card, Result, Skeleton } from "antd";
import { Dumbbell, Play } from "lucide-react";

import { useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";

import { useActiveWorkout } from "../hooks/useActiveWorkout";
import { useSessionMutations } from "../hooks/useSessionMutations";

import { ActiveWorkout } from "../components/session/ActiveWorkout";

export const ActiveWorkoutPage = () => {
  const navigate = useNavigate();
  const { message } = App.useApp();

  const { session, isLoading, isError, isFetching, refetch } =
    useActiveWorkout();

  const { start, isStarting } = useSessionMutations();

  const handleStart = async () => {
    try {
      await start({
        name: "Workout",
      });

      await refetch().unwrap();
    } catch {
      await refetch();

      message.error("Unable to start workout. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton active />
        <Card>
          <Skeleton active paragraph={{ rows: 6 }} />
        </Card>
      </div>
    );
  }

  if (session?.status === "IN_PROGRESS") {
    return (
      <ActiveWorkout
        key={session.id}
        session={session}
        onBack={() => navigate(PATHS.APP.ROUTINES)}
        onFinished={() => navigate(PATHS.APP.ROUTINES)}
        onCancelled={() => navigate(PATHS.APP.ROUTINES)}
      />
    );
  }

  if (isError) {
    return (
      <Result
        status="error"
        title="Unable to load workout"
        extra={
          <Button type="primary" onClick={() => refetch()}>
            Try again
          </Button>
        }
      />
    );
  }

  return (
    <Card className="m-auto max-w-xl flex! items-center! justify-center! w-full h-fit">
      <Result
        icon={
          <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
            <Dumbbell size={36} />
          </div>
        }
        title="Ready to train?"
        subTitle="Start an empty workout or choose one of your saved routines."
        extra={
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              type="primary"
              size="large"
              icon={<Play size={18} />}
              loading={isStarting}
              disabled={isFetching}
              onClick={handleStart}
            >
              Start empty workout
            </Button>

            <Button size="large" onClick={() => navigate(PATHS.APP.ROUTINES)}>
              Browse routines
            </Button>
          </div>
        }
      />
    </Card>
  );
};
