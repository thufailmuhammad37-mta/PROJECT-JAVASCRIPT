function StudentProfile({ student }) {
  return (
    <div className="student-profile">
      <div className={`student-avatar avatar-${student.color || "blue"}`}>
        {student.initials || student.name?.charAt(0) || "?"}
      </div>
      <div>
        <h3 className="student-name">{student.name}</h3>
        <p className="student-class">{student.className || "Kandidat"}</p>
        {student.description && (
          <p className="student-description">{student.description}</p>
        )}
      </div>
    </div>
  );
}

export default StudentProfile;