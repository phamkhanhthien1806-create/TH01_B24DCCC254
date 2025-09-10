import React from "react";
import Counter from "./Counter";
import TodoList from "./TodoList";
import ColorBox from "./ColorBox";
import StudentCard from "./StudentCard";
import Clock from "./Clock";

function App() {
  const students = [
    { name: "Nguyễn Văn A", age: 20, className: "CNTT1" },
    { name: "Trần Thị B", age: 21, className: "CNTT2" },
    { name: "Lê Văn C", age: 19, className: "CNTT3" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bài thực hành 01</h2>

      {/* Bài 1 */}
      <h3>Bài 1: Ứng dụng đếm số</h3>
      <Counter />

      {/* Bài 2 */}
      <h3>Bài 2: Danh sách công việc</h3>
      <TodoList />

      {/* Bài 3 */}
      <h3>Bài 3: Ứng dụng đổi màu nền</h3>
      <ColorBox />

      {/* Bài 4 */}
      <h3>Bài 4: Thẻ thông tin sinh viên</h3>
      {students.map((s, i) => (
        <StudentCard
          key={i}
          name={s.name}
          age={s.age}
          className={s.className}
        />
      ))}

      {/* Bài 5 */}
      <h3>Bài 5: Đồng hồ</h3>
      <Clock />
    </div>
  );
}

export default App;
