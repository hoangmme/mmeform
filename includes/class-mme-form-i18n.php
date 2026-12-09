<?php

if (!defined('ABSPATH')) {
    exit;
}

if (!class_exists('MME_Form_I18n')) {
/**
 * Chữ hệ thống của form (báo lỗi, nút chọn, trạng thái gửi) theo ngôn ngữ của form.
 * Nhãn trường, nút gửi, câu cảm ơn vẫn do người dựng form nhập; ở đây chỉ là chữ plugin tự sinh.
 */
final class MME_Form_I18n
{
    public const LANGUAGES = array('vi', 'en', 'ko');

    private const STRINGS = array(
        'vi' => array(
            'choose_one' => 'Chọn một phương án',
            'please_choose' => 'Vui lòng chọn %s.',
            'please_enter' => 'Vui lòng nhập %s.',
            'please_accept' => 'Vui lòng đánh dấu đồng ý.',
            'this_info' => 'thông tin này',
            'bad_email' => 'Email chưa đúng, ví dụ: ten@congty.vn.',
            'bad_phone' => 'Số điện thoại chưa đúng, vui lòng kiểm tra lại.',
            'bad_url' => 'Đường dẫn chưa đúng, ví dụ: https://drive.google.com/...',
            'invalid' => 'Thông tin chưa hợp lệ, vui lòng kiểm tra lại.',
            'sending' => 'Đang gửi...',
            'send_failed' => 'Không thể gửi form. Vui lòng thử lại.',
            'timeout' => 'Máy chủ phản hồi quá lâu, vui lòng thử lại.',
            'captcha' => 'Vui lòng hoàn tất bước kiểm tra chống spam.',
            'required' => '%s là trường bắt buộc.',
            'invalid_email' => '%s không đúng định dạng email.',
            'invalid_value' => '%s có giá trị không hợp lệ.',
            'too_fast' => 'Vui lòng thử lại sau một chút.',
            'rate_limit' => 'Bạn đã gửi quá nhiều lần. Vui lòng thử lại sau.',
            'captcha_failed' => 'Không qua được bước kiểm tra chống spam, vui lòng thử lại.',
            'yes' => 'Đồng ý',
            'require_any' => 'Vui lòng nhập ít nhất một trong: %s.',
            'or' => ', ',
        ),
        'en' => array(
            'choose_one' => 'Select an option',
            'please_choose' => 'Please choose %s.',
            'please_enter' => 'Please enter %s.',
            'please_accept' => 'Please tick this box to continue.',
            'this_info' => 'this information',
            'bad_email' => 'Please enter a valid email, e.g. name@company.com.',
            'bad_phone' => 'Please check the phone number.',
            'bad_url' => 'Please enter a valid link, e.g. https://drive.google.com/...',
            'invalid' => 'Please check this information.',
            'sending' => 'Sending...',
            'send_failed' => 'The form could not be sent. Please try again.',
            'timeout' => 'The server took too long to respond. Please try again.',
            'captcha' => 'Please complete the anti-spam check.',
            'required' => '%s is required.',
            'invalid_email' => '%s is not a valid email address.',
            'invalid_value' => '%s has an invalid value.',
            'too_fast' => 'Please try again in a moment.',
            'rate_limit' => 'Too many submissions. Please try again later.',
            'captcha_failed' => 'The anti-spam check failed. Please try again.',
            'yes' => 'Yes',
            'require_any' => 'Please fill in at least one of: %s.',
            'or' => ', ',
        ),
        'ko' => array(
            'choose_one' => '선택해 주세요',
            'please_choose' => '%s 항목을 선택해 주세요.',
            'please_enter' => '%s 항목을 입력해 주세요.',
            'please_accept' => '동의 항목에 체크해 주세요.',
            'this_info' => '이 정보',
            'bad_email' => '올바른 이메일을 입력해 주세요. 예: name@company.com',
            'bad_phone' => '전화번호를 다시 확인해 주세요.',
            'bad_url' => '올바른 링크를 입력해 주세요. 예: https://drive.google.com/...',
            'invalid' => '입력하신 정보를 다시 확인해 주세요.',
            'sending' => '전송 중...',
            'send_failed' => '전송하지 못했습니다. 다시 시도해 주세요.',
            'timeout' => '서버 응답이 지연되고 있습니다. 다시 시도해 주세요.',
            'captcha' => '스팸 방지 확인을 완료해 주세요.',
            'required' => '%s 항목은 필수입니다.',
            'invalid_email' => '%s 형식이 올바르지 않습니다.',
            'invalid_value' => '%s 값이 올바르지 않습니다.',
            'too_fast' => '잠시 후 다시 시도해 주세요.',
            'rate_limit' => '전송 횟수가 너무 많습니다. 잠시 후 다시 시도해 주세요.',
            'captcha_failed' => '스팸 방지 확인에 실패했습니다. 다시 시도해 주세요.',
            'yes' => '동의',
            'require_any' => '%s 중 하나 이상 입력해 주세요.',
            'or' => ', ',
        ),
    );

    /** Ngôn ngữ của form: cài đặt riêng, "auto" thì theo locale trang đang xem (Polylang/WPML đổi locale). */
    public static function language(array $settings): string
    {
        $lang = (string) ($settings['form_language'] ?? 'auto');
        if (in_array($lang, self::LANGUAGES, true)) {
            return $lang;
        }
        $locale = function_exists('determine_locale') ? determine_locale() : get_locale();
        $prefix = strtolower(substr((string) $locale, 0, 2));
        return in_array($prefix, self::LANGUAGES, true) ? $prefix : 'vi';
    }

    public static function strings(string $lang): array
    {
        return self::STRINGS[$lang] ?? self::STRINGS['vi'];
    }

    public static function get(string $lang, string $key, string $arg = ''): string
    {
        $strings = self::strings($lang);
        $text = $strings[$key] ?? (self::STRINGS['vi'][$key] ?? $key);
        return $arg !== '' ? sprintf($text, $arg) : $text;
    }
}
}
