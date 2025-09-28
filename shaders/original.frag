#version 330 core

in vec3 FragPos;
in vec3 Normal;
in vec2 TexCoord;
in vec3 VertexColor;

out vec4 FragColor;

// Uniformes opcionales
uniform vec3 objectColor = vec3(1.0, 1.0, 1.0); // blanco por defecto
uniform vec3 lightColor  = vec3(1.0, 1.0, 1.0); // luz blanca
uniform vec3 lightPos    = vec3(10.0, 10.0, 10.0);
uniform vec3 viewPos     = vec3(0.0, 0.0, 3.0);

void main() {
    // Si el color del vértice está en cero, usamos el objectColor
    vec3 baseColor = (VertexColor == vec3(0.0)) ? objectColor : VertexColor;

    // Luz ambiental mínima
    float ambientStrength = 0.2;
    vec3 ambient = ambientStrength * lightColor;

    // Luz difusa (solo si hay normales, sino será 0)
    vec3 norm = normalize(Normal);
    vec3 lightDir = normalize(lightPos - FragPos);
    float diff = max(dot(norm, lightDir), 0.0);
    vec3 diffuse = diff * lightColor;

    // Luz especular (brillo)
    float specularStrength = 0.5;
    vec3 viewDir = normalize(viewPos - FragPos);
    vec3 reflectDir = reflect(-lightDir, norm);
    float spec = pow(max(dot(viewDir, reflectDir), 0.0), 32);
    vec3 specular = specularStrength * spec * lightColor;

    // Combinamos todo
    vec3 result = (ambient + diffuse + specular) * baseColor;

    FragColor = vec4(result, 1.0);
}