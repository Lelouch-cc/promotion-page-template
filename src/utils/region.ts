/**
 * 检查是否在欧洲或美国
 * 这个工具是为了限制地区
 */
class RegionUtils {
	static async checkRegion() {
		try {
			const response = await fetch("https://ipwho.is/");
			if (response.status === 200) {
				const data = await response.json();
				const countryCode = data.country_code;

				const regionStatus = this.isEuropeOrUs(countryCode);
				if (regionStatus) {
					return true;
				} else {
					return false;
				}
			}
			return false;
		} catch (error) {
			return false;
		}
	}

	static isEuropeOrUs(countryCode: string) {
		const euroAndUsCodes = [
			"US",
			"GB",
			"FR",
			"DE",
			"IT",
			"ES",
			"NL",
			"SE",
			"FI",
			"NO",
			"DK",
			"CH",
			"BE",
			"AT",
			"PL",
			"IE",
			"PT",
			"GR",
			"CZ",
			"SK",
			"HU",
		];
		return euroAndUsCodes.includes(countryCode.toUpperCase());
	}
}

export default RegionUtils;
