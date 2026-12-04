// the falls (and the lava, slower and warmer): bright streaks running down where the mask is
shader_type canvas_item;
uniform sampler2D mask : filter_linear;
uniform float speed = 0.35;
uniform vec3 tint = vec3(1.0);
uniform float gain = 0.55;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void fragment() {
	float m = texture(mask, UV).r;
	vec4 c = texture(TEXTURE, UV);
	float col = floor(UV.x * 900.0);
	float s = fract(UV.y * 22.0 - TIME * speed * (0.8 + h(vec2(col, 1.0)) * 0.6) + h(vec2(col, 2.0)));
	float streak = smoothstep(0.0, 0.15, s) * (1.0 - smoothstep(0.15, 0.6, s));
	COLOR = vec4(c.rgb + streak * gain * tint, m);
}
