#version 330 core

// Atributos opcionales (si no existen en tu VAO, OpenGL usa 0.0 por defecto)
layout (location = 0) in vec3 aPos;      // posición
layout (location = 1) in vec3 aNormal;   // normal
layout (location = 2) in vec2 aTexCoord; // coordenadas UV
layout (location = 3) in vec3 aColor;    // color por vértice

out vec3 FragPos;
out vec3 Normal;
out vec2 TexCoord;
out vec3 VertexColor;

uniform mat4 model;
uniform mat4 view;
uniform mat4 projection;

void main() {
    // posición en mundo
    FragPos = vec3(model * vec4(aPos, 1.0));
    
    // normales (si no hay, será (0,0,0))
    Normal = mat3(transpose(inverse(model))) * aNormal;
    
    // coordenadas UV (si no hay, será (0,0))
    TexCoord = aTexCoord;
    
    // color por vértice (si no hay, será (0,0,0) y fragment usará 1.0 por defecto)
    VertexColor = aColor;
    
    gl_Position = projection * view * model * vec4(aPos, 1.0);
}
