package com.example.praktikum2.service;

import com.example.praktikum2.dto.KtpDto;

import java.util.List;

public interface KtpService {

    KtpDto createKtp(KtpDto ktpDto);

    List<KtpDto> getAllKtp();

    KtpDto getKtpById(Integer id);

    KtpDto updateKtp(Integer id, KtpDto ktpDto);

    void deleteKtp(Integer id);
}
