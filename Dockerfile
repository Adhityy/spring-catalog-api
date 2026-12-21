FROM eclipse-temurin:21-jre-alpine

WORKDIR /app

COPY target/spring.catalog.api-0.0.1-SNAPSHOT.jar app.jar

# Arahkan koneksi MySQL dari dalam container ke MySQL di host Windows
ENV SPRING_DATASOURCE_URL=jdbc:mysql://host.docker.internal:3306/catalog_db?createDatabaseIfNotExist=true

EXPOSE 8081

ENTRYPOINT ["java", "-jar", "app.jar"]
