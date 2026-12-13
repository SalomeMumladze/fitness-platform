import { Alert, Button, Result, Skeleton } from "antd";
import { ArrowLeft } from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

import { PATHS } from "@/router/path";

import { useFoodDetails } from "../hooks/useFoodDetails";

import { FoodOverview } from "../components/detaills/FoodOverview";
import { FoodDetailsContent } from "../components/detaills/FoodDetailsContent";

export const FoodDetailsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { food, isLoading, isFetching, isError, error, refetch } =
    useFoodDetails();

  const goBack = () => {
    const from = location.state?.from;

    const hasLibraryOrigin =
      typeof from === "string" &&
      (from === PATHS.APP.FOOD_LIBRARY ||
        from.startsWith(`${PATHS.APP.FOOD_LIBRARY}?`));

    if (hasLibraryOrigin) {
      navigate(-1);
      return;
    }

    navigate(PATHS.APP.FOOD_LIBRARY, {
      replace: true,
    });
  };

  if (isLoading || (isFetching && !food)) {
    return (
      <div className="space-y-6">
        <Skeleton.Button active />

        <div className="grid gap-6 md:grid-cols-[320px_1fr]">
          <Skeleton.Image active className="h-64! w-full!" />

          <Skeleton active paragraph={{ rows: 5 }} />
        </div>

        <Skeleton active paragraph={{ rows: 8 }} />
      </div>
    );
  }

  if (error && "status" in error && error.status === 404) {
    return (
      <Result
        status="404"
        title="Food not found"
        subTitle="The requested food is unavailable."
        extra={
          <Button type="primary" onClick={goBack}>
            Back to food library
          </Button>
        }
      />
    );
  }

  if (isError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Failed to load food details."
        action={
          <Button size="small" onClick={refetch}>
            Retry
          </Button>
        }
      />
    );
  }

  if (!food) {
    return (
      <Result
        status="404"
        title="Food unavailable"
        extra={<Button onClick={goBack}>Back to food library</Button>}
      />
    );
  }

  return (
    <section className="space-y-6">
      <Button type="text" icon={<ArrowLeft size={18} />} onClick={goBack}>
        Back to food library
      </Button>

      <FoodOverview
        food={food}
        onDeleted={() =>
          navigate(PATHS.APP.FOOD_LIBRARY, {
            replace: true,
          })
        }
      />

      <FoodDetailsContent key={food.id} food={food} />
    </section>
  );
};
