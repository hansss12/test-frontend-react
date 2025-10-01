interface ContainerProps {
  children: React.ReactNode;
  className?: string
}

const Container: React.FC<ContainerProps> = ({
  children,
  className
}) => {
  return (
    <div
      className={`bg-gradient-to-r from-[#5E9CD6]/25 to-[#34D399]/25 max-h-screen h-screen overflow-auto ${className}`}
    >
      {children}
    </div>
  );
};

export default Container
