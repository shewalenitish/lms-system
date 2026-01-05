function Welcome() {
    const styles = {
      container: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "40px 20px",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif"
      },
      contentWrapper: {
        maxWidth: "900px",
        margin: "0 auto",
        textAlign: "center"
      },
      heroSection: {
        background: "white",
        borderRadius: "20px",
        padding: "50px 30px",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
        marginBottom: "40px"
      },
      mainTitle: {
        fontSize: "42px",
        fontWeight: "700",
        color: "#333",
        marginBottom: "20px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text"
      },
      verificationMessage: {
        fontSize: "18px",
        color: "#666",
        marginBottom: "0"
      },
      successBadge: {
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        background: "#e8f5e9",
        color: "#2e7d32",
        padding: "8px 20px",
        borderRadius: "20px",
        fontSize: "14px",
        fontWeight: "600",
        marginTop: "15px"
      },
      coursesSection: {
        background: "white",
        borderRadius: "20px",
        padding: "40px 30px",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)"
      },
      coursesTitle: {
        fontSize: "28px",
        fontWeight: "700",
        color: "#333",
        marginBottom: "30px"
      },
      coursesList: {
        listStyle: "none",
        padding: 0,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        margin: 0
      },
      courseCard: {
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        padding: "25px 20px",
        borderRadius: "12px",
        transition: "all 0.3s ease",
        cursor: "pointer",
        border: "2px solid transparent"
      },
      courseIcon: {
        fontSize: "36px",
        marginBottom: "10px"
      },
      courseText: {
        fontSize: "16px",
        fontWeight: "600",
        color: "#333",
        margin: 0
      }
    };
  
    const courses = [
      { icon: "📘", name: "Introduction to Programming" },
      { icon: "🌐", name: "Basics of Web Development" },
      { icon: "🧠", name: "Data Structures Fundamentals" },
      { icon: "🗄️", name: "Getting Started with Databases" }
    ];
  
    return (
      <div style={styles.container}>
        <div style={styles.contentWrapper}>
          <div style={styles.heroSection}>
            <h1 style={styles.mainTitle}>Welcome to the LMS Portal</h1>
            <p style={styles.verificationMessage}>You have successfully verified your email.</p>
            <div style={styles.successBadge}>
              <span>✓</span>
              <span>Email Verified</span>
            </div>
          </div>
  
          <div style={styles.coursesSection}>
            <h3 style={styles.coursesTitle}>Available Courses</h3>
            <ul style={styles.coursesList}>
              {courses.map((course, index) => (
                <li
                  key={index}
                  style={styles.courseCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = "0 10px 30px rgba(102, 126, 234, 0.3)";
                    e.currentTarget.style.borderColor = "#667eea";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                >
                  <div style={styles.courseIcon}>{course.icon}</div>
                  <p style={styles.courseText}>{course.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }
  
  export default Welcome;