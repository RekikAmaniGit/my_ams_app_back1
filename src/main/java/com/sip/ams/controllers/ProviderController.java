package com.sip.ams.controllers;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.sip.ams.entities.Provider;
import com.sip.ams.repositories.ProviderRepository;
import com.sip.ams.services.ProviderService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.responses.ApiResponse;

@RestController
@RequestMapping("providers")
//@CrossOrigin("*")
public class ProviderController {

	@Autowired
	ProviderService providerService;

	@GetMapping("/")
	@Operation(summary = "Récupération de tous les providers")
	@ApiResponses(value = { @ApiResponse(responseCode = "200", description = "Succès de get All Providers"),
			@ApiResponse(responseCode = "500", description = "Problème lors de la récupération") })
	public ResponseEntity<List<Provider>> getAllProviders() {
		return new ResponseEntity<>(this.providerService.getAllProviders(), HttpStatus.OK);
	}

	@PostMapping("/")
	@Operation(summary = "Ajout d'un nouvel provider")
	@ApiResponses(value = { @ApiResponse(responseCode = "201", description = "Insertion avec succès"),
			@ApiResponse(responseCode = "500", description = "Problème lors de l'insertion") })
	
	/*
	public ResponseEntity<Provider> saveProvider(@RequestBody Provider p) {
		return new ResponseEntity<>(this.providerService.saveProvider(p), HttpStatus.CREATED);
	}*/
	public Provider create(@RequestParam(name="imageFile") MultipartFile file,
			@RequestParam("name") String name,
			@RequestParam("email") String email, 
			@RequestParam("address") String address
			//@RequestParam("imageName") String imageName
			) throws IOException
	{
		return providerService.saveProvider(file,name,email,address);
	}

	
	@Operation(summary = "Recherche d'un provider par son id")
	@ApiResponses(value = { @ApiResponse(responseCode = "200", description = "Si provider est trouvé"),
			@ApiResponse(responseCode = "404", description = "Provider inexistant") })
	@GetMapping("/{id}")
	public ResponseEntity<Provider> getProviderById(@PathVariable int id) {
		
	 Optional<Provider> opt = this.providerService.getProviderById(id);

		if (opt.isEmpty())
			return ResponseEntity.notFound().build();
		else
			return new ResponseEntity<>(opt.get(), HttpStatus.OK); // code 200
	}
	
	@Operation(summary = "Suppression d'un provider par son id")
	@ApiResponses(value = { @ApiResponse(responseCode = "204", description = "Si provider est trouvé puis supprimé"),
			@ApiResponse(responseCode = "404", description = "Provider inexistant") })
	@DeleteMapping("/{id}")
	public ResponseEntity<Provider> deleteProviderById(@PathVariable int id){
		
		Optional<Provider> opt = this.providerService.getProviderById(id);
		
		if (opt.isEmpty())
			return ResponseEntity.notFound().build();  // code 404
		else {
			this.providerService.deleteProviderById(id);
			return ResponseEntity.noContent().build();  // code 204
		}
	}
	
	@Operation(summary = "Mise à jour d'un provider")
	@ApiResponses(value = { @ApiResponse(responseCode = "200", description = "Si mise à jour avec succès"),
			@ApiResponse(responseCode = "404", description = "Provider inexistant") })
	
	@PutMapping("/")
	public ResponseEntity<Provider> updateProvider(@RequestBody Provider provider){
	
		Optional<Provider> opt = this.providerService.getProviderById(provider.getId());
		
		if (opt.isEmpty())
			return ResponseEntity.notFound().build();  // code 404
		else {
			Provider savedProvider = opt.get();
			savedProvider.setName(provider.getName());
			savedProvider.setAddress(provider.getAddress());
			savedProvider.setEmail(provider.getEmail());
			return new ResponseEntity<>(this.providerService.saveProvider(savedProvider), HttpStatus.OK);
		}
	}
}
