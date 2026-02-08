package com.mini.pms.restcontroller.response;

import com.fasterxml.jackson.annotation.JsonGetter;
import com.mini.pms.entity.Role;
import lombok.Data;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
public class MemberResponse {
    private long id;
    private String email;
    private String name;
    private List<RoleResponse> roles;
    private String city;
    private String address;
    private String state;
    private String zip;
    private String status;
    private String phone;

    @JsonGetter("roles")
    public List<Map<String, String>> getRoles() {
        if (roles == null)
            return List.of();
        return roles.stream()
                .filter(m -> m.getName() != null)
                .map(m -> {
                    Map<String, String> map = new HashMap<>();
                    map.put("role", m.getName());
                    return map;
                }).toList();
    }

}
