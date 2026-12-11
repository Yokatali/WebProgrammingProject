import { useApi } from "../hooks/useApi.js";
import { formatDate } from "../utils/format.js";
import Loading from "./Loading.jsx";
import ErrorMessage from "./ErrorMessage.jsx";

function AdminUsers() {
  const { data: users, loading, error } = useApi("/admin/users");

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Year</th>
            <th>Role</th>
            <th>Joined</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.department || "-"}</td>
              <td>{user.year || "-"}</td>
              <td>{user.role}</td>
              <td>{formatDate(user.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminUsers;
