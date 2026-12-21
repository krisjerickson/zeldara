// the aurora: the painting's own curtains swaying sideways by rows and shimmering
shader_type canvas_item;
uniform sampler2D mask : filter_linear;
void fragment() {
	float m = texture(mask, UV).r;
	float sway = sin(UV.y * 40.0 + TIME * 0.7) * 0.004 + sin(UV.x * 18.0 + TIME * 0.45) * 0.003;
	vec4 c = texture(TEXTURE, UV + vec2(sway, 0.0));
	float sh = 1.0 + 0.25 * sin(UV.x * 60.0 - TIME * 1.3) * sin(TIME * 0.6 + UV.x * 9.0);
	COLOR = vec4(c.rgb * sh, m * texture(mask, UV + vec2(sway, 0.0)).r);
}
