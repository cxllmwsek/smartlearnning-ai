import { useEffect, useState } from "react";
import { getCourses } from "../api/auth";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getCourses().then(res => setCourses(res.data));
  }, []);

  return (
    <div>
      <h1>All Courses</h1>
      {courses.map(c => (
        <div key={c.id}>
          <h2>{c.title}</h2>
          <p>{c.category}</p>
        </div>
      ))}
    </div>
  );
}
