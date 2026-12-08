import { Alert, Button, Result, Skeleton, Tag } from "antd";

import { ArrowLeftOutlined } from "@ant-design/icons";

import { useNavigate, useLocation } from "react-router-dom";

import { PATHS } from "@/router/path";

import { useFoodDetails } from "../hooks/useFoodDetails";

import { FoodDetailsContent } from "../components/detaills/FoodDetailsContent";
import { FavoriteFoodButton } from "../components/FavoriteFoodButton";
import { CustomFoodActions } from "../components/custom/customFoodActions";

export const FoodDetailsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { food, isLoading, isFetching, isError, error, refetch } =
    useFoodDetails();

  // Return to the original library history entry.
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
        <Skeleton active paragraph={{ rows: 2 }} />

        <div className="aspect-video animate-pulse rounded-2xl bg-gray-100" />

        <Skeleton active paragraph={{ rows: 6 }} />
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
      <Button type="text" icon={<ArrowLeftOutlined />} onClick={goBack}>
        Back to food library
      </Button>

      <div>
        <p className="mb-1 text-sm text-gray-500">{food.category.name}</p>
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">{food.name}</h1>

          <div className="flex items-center gap-2">
            <FavoriteFoodButton foodId={food.id} />
            {food.isCustom && <Tag color="blue">Custom</Tag>}

            <CustomFoodActions
              food={food}
              onDeleted={() =>
                navigate(PATHS.APP.FOOD_LIBRARY, {
                  replace: true,
                })
              }
            />
          </div>
        </div>
      </div>

      <FoodDetailsContent key={food.id} food={food} />
    </section>
  );
};
