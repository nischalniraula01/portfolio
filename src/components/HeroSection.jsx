import React, { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Text3D, Center, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";
import Profile from "../assets/Profile.jpg";

const Hero = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ["Frontend Developer", "UI/UX Designer", "React Specialist", "Creative Coder"];
  const currentRole = roles[loopNum % roles.length];

  useEffect(() => {
    const handleTyping = () => {
      setText(currentRole.substring(0, isDeleting ? text.length - 1 : text.length + 1));
      
      if (!isDeleting && text === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
      
      setTypingSpeed(isDeleting ? 50 : 150);
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, currentRole, typingSpeed]);

  // 3D Sphere Component
 // Simplified Sphere Component without 3D text
const AnimatedSphere = () => {
  return (
    <Float speed={4} rotationIntensity={2} floatIntensity={1}>
      <mesh>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          color="#d62828"
          metalness={0.8}
          roughness={0.2}
          emissive="#d62828"
          emissiveIntensity={0.2}
        />
        <Sparkles count={100} scale={2} size={0.5} speed={0.3} />
      </mesh>
    </Float>
  );
};

  // 3D Text Component
  const Name3D = () => {
    return (
      <Center>
        <Float speed={3} rotationIntensity={0.5} floatIntensity={1}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.5}
            height={0.2}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.02}
            bevelOffset={0}
            bevelSegments={5}
          >
            Nischal
            <meshNormalMaterial />
          </Text3D>
        </Float>
      </Center>
    );
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 md:px-10 overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#d62828]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#d62828]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-16 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#d62828] font-semibold tracking-wider mb-4 text-lg"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-black text-gray-900 leading-tight"
          >
            Nischal <span className="text-[#d62828]">Niraula</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-6 h-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-700">
              <span className="text-[#d62828]">|</span>
              {" "}
              <span className="bg-gradient-to-r from-[#d62828] to-pink-600 bg-clip-text text-transparent">
                {text}
              </span>
              <span className="animate-pulse">|</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-gray-600 mt-8 text-lg leading-relaxed max-w-2xl"
          >
            I craft immersive digital experiences using modern web technologies. 
            Specialized in React, Next.js, and cutting-edge UI/UX design principles 
            to build performant, scalable, and beautiful web applications.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="grid grid-cols-3 gap-4 mt-10"
          >
            <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-[#d62828]">50+</div>
              <div className="text-gray-600">Projects</div>
            </div>
            <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-[#d62828]">3+</div>
              <div className="text-gray-600">Years Exp</div>
            </div>
            <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-[#d62828]">100%</div>
              <div className="text-gray-600">Satisfaction</div>
            </div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-wrap gap-4 mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative bg-gradient-to-r from-[#d62828] to-red-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden"
            >
              <span className="relative z-10">Explore My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-[#d62828] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative bg-transparent border-2 border-[#d62828] text-[#d62828] px-8 py-4 rounded-xl font-semibold hover:text-white transition-all duration-300 overflow-hidden group"
            >
              <span className="relative z-10">Get In Touch</span>
              <div className="absolute inset-0 bg-[#d62828] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Side - 3D Scene & Profile */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2 relative h-[400px] md:h-[600px]"
        >
          {/* 3D Canvas */}
          {/* <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <directionalLight position={[5, 5, 5]} intensity={0.8} />
              <AnimatedSphere />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={2}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 2}
              />
            </Canvas>
          </div> */}

          {/* Profile Image with 3D Effect */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="relative z-10 flex justify-center items-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Outer Glow Ring */}
              {/* <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d62828] to-pink-600 animate-spin-slow">
                <div className="absolute inset-2 rounded-full bg-gray-50"></div>
              </div> */}
              
              {/* Profile Image */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="absolute inset-4 rounded-full overflow-hidden border-4 border-white shadow-2xl"
              >
                <img
                  src={Profile}
                  alt="Nischal Niraula"
                  className="w-full h-full object-cover"
                />
                {/* Glow Overlay */}
                
              </motion.div>

              {/* Floating Elements */}
              {/* <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center"
              >
                <span className="text-[#d62828] font-bold text-sm">React</span>
              </motion.div> */}
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center"
              >
                <span className="text-[#d62828] font-bold text-sm">UI/UX</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Floating Tech Icons */}
          {/* <div className="absolute top-10 right-10 z-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center"
            >
              <span className="text-[#d62828] font-bold">TS</span>
            </motion.div>
          </div> */}
          <div className="absolute bottom-10 left-10 z-20">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
              className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center"
            >
              <span className="text-[#d62828] font-bold">JS</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      {/* <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center text-gray-400"
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </motion.div> */}

      {/* Add custom animation for spin-slow */}
     
    </section>
  );
};

export default Hero;