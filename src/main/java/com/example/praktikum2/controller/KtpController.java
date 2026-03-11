package com.example.praktikum2.controller;

import com.example.praktikum2.dto.KtpDto;
import com.example.praktikum2.service.KtpService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ktp")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class KtpController {

    private KtpService ktpService;

    @PostMapping
    public ResponseEntity<KtpDto> createKtp(@Valid @RequestBody KtpDto ktpDto) {
        KtpDto savedKtp = ktpService.createKtp(ktpDto);
        return new ResponseEntity<>(savedKtp, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<KtpDto>> getAllKtp() {
        List<KtpDto> ktpList = ktpService.getAllKtp();
        return ResponseEntity.ok(ktpList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<KtpDto> getKtpById(@PathVariable("id") Integer id) {
        KtpDto ktpDto = ktpService.getKtpById(id);
        return ResponseEntity.ok(ktpDto);
    }

    @PutMapping("/{id}")
    public ResponseEntity<KtpDto> updateKtp(@PathVariable("id") Integer id, @Valid @RequestBody KtpDto updatedKtp) {
        KtpDto ktpDto = ktpService.updateKtp(id, updatedKtp);
        return ResponseEntity.ok(ktpDto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteKtp(@PathVariable("id") Integer id) {
        ktpService.deleteKtp(id);
        return ResponseEntity.ok("Data KTP berhasil dihapus");
    }
}
