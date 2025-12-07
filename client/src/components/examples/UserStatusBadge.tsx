import UserStatusBadge from "../UserStatusBadge";

export default function UserStatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <UserStatusBadge status="synced" />
      <UserStatusBadge status="syncing" />
      <UserStatusBadge status="error" />
      <UserStatusBadge status="pending" />
    </div>
  );
}
