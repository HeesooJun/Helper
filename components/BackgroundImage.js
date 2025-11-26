export default function BackgroundImage({ children }) {
    return (
      <div
        style={{
          backgroundImage: "url('/Main.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          minHeight: "90vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#f2f2f2",
          boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.5)",
        }}
      >
        {children}
      </div>
    );
  }