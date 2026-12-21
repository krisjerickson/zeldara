// the lake: the painting itself, rippled where the water mask is (two crossing slow waves), with small glints
shader_type canvas_item;
uniform sampler2D mask : filter_linear;
uniform float amp = 0.0014;
void fragment() {
	float m = texture(mask, UV).r;
	vec2 off = vec2(sin(UV.y * 230.0 + TIME * 1.5) * amp + sin((UV.x + UV.y) * 120.0 - TIME * 1.05) * amp * 0.7,
	                sin(UV.x * 190.0 + TIME * 1.2) * amp * 0.6);
	vec4 c = texture(TEXTURE, UV + off * m);
	float g = pow(max(0.0, sin(UV.x * 410.0 + UV.y * 90.0 + TIME * 1.7) * sin(UV.y * 300.0 - TIME * 1.3)), 60.0) * 0.18;
	COLOR = vec4(c.rgb + g * vec3(0.7, 0.9, 1.0), m);
}
