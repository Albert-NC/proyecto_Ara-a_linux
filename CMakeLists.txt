cmake_minimum_required(VERSION 3.10)
project(EjemploArana)

set(CMAKE_CXX_STANDARD 17)

# Include directories
include_directories(
    glad/include
    include
    /usr/local/include        # Para SOIL2
    /usr/include/assimp       # Para Assimp
)

# Find OpenGL
find_package(OpenGL REQUIRED)

# Find X11
find_package(X11 REQUIRED)
include_directories(${X11_INCLUDE_DIR})

# Source files
set(SOURCES
    main.cpp
    glad/src/glad.c
)

# Crear ejecutable
add_executable(${PROJECT_NAME} ${SOURCES})

# Link libraries
target_link_libraries(${PROJECT_NAME} 
    glfw                      # GLFW primero
    /usr/local/lib/libsoil2.a # SOIL2 estática
    OpenGL::GL                # OpenGL después de SOIL2
    /usr/lib/x86_64-linux-gnu/libassimp.so
    ${X11_LIBRARIES}          # X11
    dl                        # Librería dinámica
    m                         # Matemáticas
)
