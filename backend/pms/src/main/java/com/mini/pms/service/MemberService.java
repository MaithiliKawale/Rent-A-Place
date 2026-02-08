package com.mini.pms.service;

import com.mini.pms.entity.Member;
import com.mini.pms.restcontroller.request.ChangePasswordRequest;
import com.mini.pms.restcontroller.request.ForgotPasswordRequest;

import com.mini.pms.restcontroller.request.MemberRequest;

public interface MemberService {
    Member findByEmail(String email);

    Member profile(long id);

    Member findById(Long id);

    Member update(Long id, MemberRequest member);

    String changePassword(ChangePasswordRequest changePasswordRequest);

    String changeMyPassword(ChangePasswordRequest changePasswordRequest, String email);

    String forgotPassword(ForgotPasswordRequest forgotPasswordRequest);

    String resetPassword(String email, String password);

}
