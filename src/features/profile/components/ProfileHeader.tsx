import { Card, Tag, Typography } from "antd";

import { ProfileAvatar } from "./ProfileAvatar";

import type { AccountInfo } from "../types/profile.types";

interface ProfileHeaderProps {
  user: AccountInfo;
}

export const ProfileHeader = ({ user }: ProfileHeaderProps) => (
  <Card>
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <ProfileAvatar avatarUrl={user.avatarUrl} />

      <div className="flex-1 text-center sm:text-left">
        <Typography.Title level={3} className="mb-1!">
          {user.firstName} {user.lastName}
        </Typography.Title>

        <Typography.Text type="secondary">{user.email}</Typography.Text>

        <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
          <Tag color={user.emailVerifiedAt ? "green" : "default"}>
            {user.emailVerifiedAt ? "Verified account" : "Email not verified"}
          </Tag>

          <Tag>
            Member since{" "}
            {new Date(user.createdAt).toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </Tag>
        </div>
      </div>
    </div>
  </Card>
);
