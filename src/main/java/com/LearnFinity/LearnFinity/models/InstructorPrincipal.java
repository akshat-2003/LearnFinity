package com.LearnFinity.LearnFinity.models;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;

public class InstructorPrincipal implements UserDetails {
    private Instructor instructor;

    public InstructorPrincipal(Instructor instructor){
        this.instructor=instructor;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return Collections.singleton(new SimpleGrantedAuthority("INSTRUCTOR"));
    }

    @Override
    public String getPassword() {
        return instructor.getPassword();
    }

    @Override
    public String getUsername() {
        return instructor.getUsername();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}
